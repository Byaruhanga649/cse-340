// Volunteer Model

import db from "./db.js";

// Add a user as a volunteer for a project
async function addVolunteer(project_id, user_id) {
    const sql = `
        INSERT INTO project_volunteers
        (project_id, user_id)
        VALUES ($1, $2)
        ON CONFLICT (project_id, user_id) DO NOTHING
        RETURNING *;
    `;

    const result = await db.query(sql, [project_id, user_id]);

    return result.rows[0];
}

// Remove a user from a project
async function removeVolunteer(project_id, user_id) {
    const sql = `
        DELETE FROM project_volunteers
        WHERE project_id = $1 AND user_id = $2
        RETURNING *;
    `;

    const result = await db.query(sql, [project_id, user_id]);

    return result.rows[0];
}

// Get all projects a user has volunteered for
async function getUserVolunteers(user_id) {
    const sql = `
        SELECT
            serviceproject.project_id,
            serviceproject.title,
            serviceproject.description,
            serviceproject.pr_date AS date,
            serviceproject.pr_location AS location,
            serviceproject.organization_id,
            organization.name AS organization_name
        FROM public.serviceproject
        INNER JOIN public.project_volunteers
            ON serviceproject.project_id = project_volunteers.project_id
        INNER JOIN public.organization
            ON serviceproject.organization_id = organization.organization_id
        WHERE project_volunteers.user_id = $1
        ORDER BY serviceproject.pr_date ASC;
    `;

    const result = await db.query(sql, [user_id]);

    return result.rows;
}

// Check whether a user has volunteered for a project
async function checkVolunteer(project_id, user_id) {
    const sql = `
        SELECT *
        FROM project_volunteers
        WHERE project_id = $1 AND user_id = $2;
    `;

    const result = await db.query(sql, [project_id, user_id]);

    return result.rows.length > 0;
}

export {
    addVolunteer,
    removeVolunteer,
    getUserVolunteers,
    checkVolunteer
};