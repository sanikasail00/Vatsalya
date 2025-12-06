// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// API Helper Functions
const api = {
    // Maternal API calls
    maternal: {
        create: async (data) => {
            const response = await fetch(`${API_BASE_URL}/maternal`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return response.json();
        },
        getAll: async () => {
            const response = await fetch(`${API_BASE_URL}/maternal`);
            return response.json();
        },
        getById: async (id) => {
            const response = await fetch(`${API_BASE_URL}/maternal/${id}`);
            return response.json();
        }
    },
    
    // Infant API calls
    infant: {
        create: async (data) => {
            const response = await fetch(`${API_BASE_URL}/infant`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return response.json();
        },
        getAll: async () => {
            const response = await fetch(`${API_BASE_URL}/infant`);
            return response.json();
        },
        getById: async (id) => {
            const response = await fetch(`${API_BASE_URL}/infant/${id}`);
            return response.json();
        }
    },
    
    // NICU API calls
    nicu: {
        create: async (data) => {
            const response = await fetch(`${API_BASE_URL}/nicu`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return response.json();
        },
        getAll: async () => {
            const response = await fetch(`${API_BASE_URL}/nicu`);
            return response.json();
        },
        getById: async (id) => {
            const response = await fetch(`${API_BASE_URL}/nicu/${id}`);
            return response.json();
        },
        updateVitals: async (id, vitalSigns) => {
            const response = await fetch(`${API_BASE_URL}/nicu/${id}/vitals`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ vitalSigns })
            });
            return response.json();
        }
    },
    
    // Doctor/Messages API calls
    doctor: {
        sendMessage: async (data) => {
            const response = await fetch(`${API_BASE_URL}/doctor/message`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return response.json();
        },
        getMessages: async () => {
            const response = await fetch(`${API_BASE_URL}/doctor/messages`);
            return response.json();
        },
        getMaternalReport: async (id) => {
            const response = await fetch(`${API_BASE_URL}/doctor/report/maternal/${id}`);
            return response.json();
        },
        getInfantReport: async (id) => {
            const response = await fetch(`${API_BASE_URL}/doctor/report/infant/${id}`);
            return response.json();
        }
    }
};

// Export for use in script.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
}
