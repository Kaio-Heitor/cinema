const   { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Filme = sequelize.define('Filme', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    genero : {
        type: DataTypes.STRING,
        allowNull: false  
    },
    classificacao: {
        type: DataTypes.STRING,
        allowNull: false
    },
    duracao: {
        type: DataTypes.INTEGER,
        allowNull: false   
    },  
    sinopse: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    imagem: {
        type: DataTypes.STRING,
    }
});

module.exports = Filme;
