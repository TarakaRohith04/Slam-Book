const STORAGE_KEYS = {
    USERS: 'dsb_users',
    CURRENT_USER: 'dsb_current_user',
};

const getUsers = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.USERS);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        return [];
    }
};

const saveUsers = (users) => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const authService = {
    register: (username, password) => {
        const users = getUsers();
        if (users.find(u => u.username === username)) {
            throw new Error('Username already exists');
        }

        const newUser = {
            id: Date.now().toString(),
            username,
            password, // In a real app, hash this!
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        saveUsers(users);
        return newUser;
    },

    login: (username, password) => {
        const users = getUsers();
        const user = users.find(u => u.username === username && u.password === password);

        if (!user) {
            throw new Error('Invalid credentials');
        }

        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
        return user;
    },

    logout: () => {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    },

    getCurrentUser: () => {
        try {
            const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            return null;
        }
    }
};
