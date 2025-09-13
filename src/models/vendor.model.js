const pool = require("../config/db");

//function to retrieve all vendors from database
const getAllVendors = async () => {
  try {
    const result = await pool.query("SELECT * FROM vendors ORDER BY id ASC");
    return result.rows;
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

//function to retrieve a single vendors from database
const getVendorById = async (id) => {
  const result = await pool.query(
    `
        SELECT 
            v.*, 
            COALESCE(
                json_agg(
                    json_build_object('id', c.id, 'name', c.name, 'email', c.email, 'phone_number', c.phone_number)
                ) FILTER (WHERE c.id IS NOT NULL), 
                '[]'
            ) AS contacts
        FROM 
            vendors v
        LEFT JOIN 
            contacts c ON v.id = c.vendor_id
        WHERE 
            v.id = $1
        GROUP BY 
            v.id;
    `,
    [id]
  );
  return result.rows[0];
};

const createVendor = async (vendorData) => {
  const { name, address, website } = vendorData;
  try {
    const result = await pool.query(
      "INSERT INTO vendors(name, address, website) VALUES ($1, $2, $3) RETURNING *",
      [name, address, website]
    );
    return result.rows[0];
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

const updateVendor = async (id, vendorData) => {
  const { name, address, website } = vendorData;
  try {
    const result = await pool.query(
      "UPDATE vendors SET name = $1, address = $2, website = $3  WHERE id = $4 RETURNING *",
      [name, address, website, id]
    );
    return result.rows[0];
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

const deleteVendor = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM vendors WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rows[0];
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};


// This is the NEW advanced query for the dashboard
const getAllVendorsWithPerformance = async () => {
  try {
    const result = await pool.query(`
            SELECT
                v.id,
                v.name,
                COUNT(pl.id)::int AS total_reviews,
                TRUNC(AVG(pl.quality_score), 2) AS average_quality_score,
                TRUNC(AVG(pl.communication_score), 2) AS average_communication_score,
                TRUNC(AVG(pl.accuracy_score), 2) AS average_accuracy_score,
                COALESCE((COUNT(CASE WHEN pl.on_time = true THEN 1 END) * 100.0 / NULLIF(COUNT(pl.id), 0)), 0) AS on_time_percentage
            FROM
                vendors v
            LEFT JOIN
                purchase_orders po ON v.id = po.vendor_id
            LEFT JOIN
                performance_logs pl ON po.id = pl.order_id
            GROUP BY
                v.id, v.name
            ORDER BY
                v.name;
        `);
    return result.rows;
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

module.exports = {
  getAllVendors: getAllVendorsWithPerformance, // 👈 This is the key change
  getVendorById,
  createVendor,
  updateVendor,
  deleteVendor,
};
