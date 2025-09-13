const pool = require("../config/db");

const createLog = async (logData) => {
  const {
    quality_score,
    on_time,
    communication_score,
    accuracy_score,
    notes,
    order_id,
  } = logData;

  const result = await pool.query(
    `INSERT INTO performance_logs 
            (quality_score, on_time, communication_score, accuracy_score, notes, order_id) 
         VALUES 
            ($1, $2, $3, $4, $5, $6) 
         RETURNING id AS log_id, quality_score, on_time, communication_score, accuracy_score, notes`,
    [
      quality_score,
      on_time,
      communication_score,
      accuracy_score,
      notes,
      order_id,
    ]
  );
  return result.rows[0];
};

const updateLog = async (id, logData) => {
  const { quality_score, on_time, communication_score, accuracy_score, notes } =
    logData;
  const result = await pool.query(
    "UPDATE performance_logs SET quality_score = $1, on_time = $2, communication_score = $3, accuracy_score = $4, notes = $5 WHERE id = $6 RETURNING *",
    [quality_score, on_time, communication_score, accuracy_score, notes, id]
  );
  return result.rows[0];
};

const deleteLog = async (id) => {
  const result = await pool.query(
    "DELETE FROM performance_logs WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
};

module.exports = {
  createLog,
  updateLog,
  deleteLog,
};
