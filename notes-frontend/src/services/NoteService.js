import axios from 'axios';

const API_BASE_URL = 'https://notes-app-4d72.onrender.com/api/notes';

const noteService = {
    /**
     * Fetch all notes from the backend database.
     * HTTP GET /api/notes
     */
    getAllNotes: async () => {
        const response = await axios.get(API_BASE_URL);
        return response.data;
    },

    /**
     * Fetch a single note by its unique identifier.
     * HTTP GET /api/notes/{id}
     */
    getNoteById: async (id) => {
        const response = await axios.get(`${API_BASE_URL}/${id}`);
        return response.data;
    },

    /**
     * Create a new note.
     * HTTP POST /api/notes
     */
    createNote: async (note) => {
        const response = await axios.post(API_BASE_URL, note);
        return response.data;
    },

    /**
     * Update an existing note's content and metadata.
     * HTTP PUT /api/notes/{id}
     */
    updateNote: async (id, noteDetails) => {
        const response = await axios.put(`${API_BASE_URL}/${id}`, noteDetails);
        return response.data;
    },

    /**
     * Delete a note permanently.
     * HTTP DELETE /api/notes/{id}
     */
    deleteNote: async (id) => {
        const response = await axios.delete(`${API_BASE_URL}/${id}`);
        return response.data;
    },

    /**
     * Toggle the favorite status of a note.
     * HTTP PUT /api/notes/{id}/favorite
     */
    favoriteNote: async (id) => {
        const response = await axios.put(`${API_BASE_URL}/${id}/favorite`);
        return response.data;
    },

    /**
     * Toggle the archived status of a note.
     * HTTP PUT /api/notes/{id}/archive
     */
    archiveNote: async (id) => {
        const response = await axios.put(`${API_BASE_URL}/${id}/archive`);
        return response.data;
    },

    /**
     * Fetch all favorite notes.
     * HTTP GET /api/notes/favorites
     */
    getFavoriteNotes: async () => {
        const response = await axios.get(`${API_BASE_URL}/favorites`);
        return response.data;
    },

    /**
     * Fetch all archived notes.
     * HTTP GET /api/notes/archive
     */
    getArchivedNotes: async () => {
        const response = await axios.get(`${API_BASE_URL}/archive`);
        return response.data;
    }
};

export default noteService;
