const axios = require('axios');


const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL;

const sendNotification = async (name, email) => {
    if (!NOTIFICATION_SERVICE_URL) {
        console.error("NOTIFICATION_SERVICE_URL is not set in .env");
        // Pilih untuk melempar error atau hanya mencatat log
        throw new Error("Notification Service URL not configured.");
    }

    try {
        const payload = {
            name: name,
            email: email
        };

        const response = await axios.post(`${NOTIFICATION_SERVICE_URL}/api/notify`, payload);

        
        return response.data;
    } catch (error) {
       
        console.error(`Error communicating with Notification Service: ${error.message}`);
        
       
        return { status: 'notification_failed', error: error.message };
    }
};

module.exports = {
    sendNotification
};