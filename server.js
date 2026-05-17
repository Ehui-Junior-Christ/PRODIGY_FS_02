const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = 'super_secret_key_prodigy_fs_02'; // Dans un projet réel, utiliser dotenv

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Initialisation de la base de données
const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Erreur de connexion à la base de données', err);
    } else {
        console.log('Connecté à la base de données SQLite');
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        // Table des utilisateurs (Administrateurs)
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            role TEXT
        )`);

        // Table des employés
        db.run(`CREATE TABLE IF NOT EXISTS employees (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            firstName TEXT,
            lastName TEXT,
            email TEXT UNIQUE,
            position TEXT,
            department TEXT,
            salary REAL
        )`);

        // Création d'un administrateur par défaut s'il n'existe pas
        db.get('SELECT * FROM users WHERE username = ?', ['admin'], async (err, row) => {
            if (!row) {
                const hashedPassword = await bcrypt.hash('admin123', 10);
                db.run('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', ['admin', hashedPassword, 'ADMIN']);
                console.log('Utilisateur admin par défaut créé (admin / admin123)');
            }
        });
    });
}

// --- Middleware d'authentification ---
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'Accès refusé. Jeton manquant.' });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ error: 'Jeton invalide ou expiré.' });
        req.user = user;
        next();
    });
}

// --- Routes d'Authentification ---
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Le nom d\'utilisateur et le mot de passe sont requis.' });
    }

    db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
        if (err) return res.status(500).json({ error: 'Erreur serveur.' });
        if (!user) return res.status(401).json({ error: 'Nom d\'utilisateur ou mot de passe incorrect.' });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(401).json({ error: 'Nom d\'utilisateur ou mot de passe incorrect.' });

        const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, SECRET_KEY, { expiresIn: '2h' });
        res.json({ token, username: user.username, role: user.role });
    });
});

// --- Routes CRUD des Employés ---

// Obtenir tous les employés
app.get('/api/employees', authenticateToken, (req, res) => {
    db.all('SELECT * FROM employees', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Créer un employé (Validation)
app.post('/api/employees', authenticateToken, (req, res) => {
    const { firstName, lastName, email, position, department, salary } = req.body;

    if (!firstName || !lastName || !email || !position) {
        return res.status(400).json({ error: 'Prénom, Nom, Email et Poste sont obligatoires.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Format d\'email invalide.' });
    }

    const sql = 'INSERT INTO employees (firstName, lastName, email, position, department, salary) VALUES (?, ?, ?, ?, ?, ?)';
    db.run(sql, [firstName, lastName, email, position, department, salary], function(err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Cet email est déjà utilisé.' });
            }
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ id: this.lastID, firstName, lastName, email, position, department, salary });
    });
});

// Mettre à jour un employé
app.put('/api/employees/:id', authenticateToken, (req, res) => {
    const { firstName, lastName, email, position, department, salary } = req.body;
    const { id } = req.params;

    if (!firstName || !lastName || !email || !position) {
        return res.status(400).json({ error: 'Prénom, Nom, Email et Poste sont obligatoires.' });
    }

    const sql = 'UPDATE employees SET firstName = ?, lastName = ?, email = ?, position = ?, department = ?, salary = ? WHERE id = ?';
    db.run(sql, [firstName, lastName, email, position, department, salary, id], function(err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Cet email est déjà utilisé par un autre employé.' });
            }
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Employé non trouvé.' });
        }
        res.json({ message: 'Employé mis à jour avec succès.' });
    });
});

// Supprimer un employé
app.delete('/api/employees/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    db.run('DELETE FROM employees WHERE id = ?', id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Employé non trouvé.' });
        }
        res.json({ message: 'Employé supprimé avec succès.' });
    });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
