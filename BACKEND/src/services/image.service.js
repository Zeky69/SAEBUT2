const fs = require('fs');
const path = require('path');

const getImage = async (req, res) => {
    try {
        //envoyer le fichier si il existe
         // Nom de fichier seul : jamais de chemin (« ../ » permettait de lire n'importe quel fichier du serveur).
         const filename = path.basename(String(req.params.filename || ''));
         if (!filename || filename.startsWith('.')) return { error: 0, data: path.join(__dirname, '../upload', 'default.png') };
         const file = path.join(__dirname, '../upload', filename);
         if (!fs.existsSync(file)) {
             return { error: 0 , data: path.join(__dirname, '../upload', 'default.png') };
            }
         return {error:0 , data:file};
    } catch (error) {
        console.error(error);
        return { error: 1 , data: "Server Error"};
    }
}

const uploadImage = async (req, res) => {
    try {
        const file = req.files && req.files.file;
        if (!file) return { error: 1, data: "Aucun fichier" };
        // Nom de fichier seul et image seulement : « ../ » permettait d'écrire n'importe où sur le serveur.
        const filename = path.basename(String(file.name || ''));
        if (!/^[\w\-. ]+\.(png|jpe?g|webp|gif)$/i.test(filename) || filename.startsWith('.')) return { error: 1, data: "Fichier refusé" };
        const uploadPath = path.join(__dirname, '../upload', filename);
        await file.mv(uploadPath, (err) => {
            if (err) {
                console.error(err);
                return { error: 1 , data: "Server Error" };
            }
        });
        return { error: 0 , data: "File Uploaded Successfully" };

    } catch (error) {
        console.error(error);
        return  { error: 1 , data: "Server Error" } ;
    }
}

const removeImage = async (req, res) => {
    try {
        const filename = path.basename(String(req.params.filename || ''));
        if (!filename || filename.startsWith('.') || filename === 'default.png') return { error: 1 , data: "File Not Found" };
        const file = path.join(__dirname, '../upload', filename);
        if (!fs.existsSync(file)) {
            return { error: 1 , data: "File Not Found" };
        }
        fs.unlinkSync(file);
        return { error: 0 , data: "File Deleted Successfully" };
    } catch (error) {
        console.error(error);
        return { error: 1 , data: "Server Error"}
    }
}


module.exports = {
    getImage,
    uploadImage,
    removeImage
}
