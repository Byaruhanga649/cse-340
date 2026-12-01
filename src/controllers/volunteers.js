// Volunteer Controller

import {
    addVolunteer,
    removeVolunteer,
    checkVolunteer
} from '../models/volunteers.js';

import { getProjectDetails } from '../models/projects.js';

// Register a logged-in user as a volunteer.
const processVolunteerSignup = async (req, res) => {
    const projectId = req.params.id;
    const userId = req.session.user.user_id;

    try {
        const project = await getProjectDetails(projectId);

        if (!project) {
            req.flash('error', 'Service project not found.');
            return res.redirect('/projects');
        }

        const alreadyVolunteered = await checkVolunteer(projectId, userId);

        if (alreadyVolunteered) {
            req.flash('error', 'You have already signed up for this project.');
            return res.redirect(`/project/${projectId}`);
        }

        await addVolunteer(projectId, userId);

        req.flash('success', 'You have successfully signed up to volunteer!');
        res.redirect(`/project/${projectId}`);

    } catch (error) {
        console.error('VOLUNTEER SIGNUP ERROR:', error);
        req.flash('error', 'Unable to sign up for this project.');
        res.redirect(`/project/${projectId}`);
    }
};

// Remove a logged-in user from a project.
const processVolunteerRemoval = async (req, res) => {
    const projectId = req.params.id;
    const userId = req.session.user.user_id;

    try {
        await removeVolunteer(projectId, userId);

        req.flash('success', 'You have successfully removed yourself from this project.');
        res.redirect(req.get('referer') || '/dashboard');

    } catch (error) {
        console.error('VOLUNTEER REMOVAL ERROR:', error);
        req.flash('error', 'Unable to remove your volunteer registration.');
        res.redirect('/dashboard');
    }
};

export {
    processVolunteerSignup,
    processVolunteerRemoval
};