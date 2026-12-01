function normalizePhone(phone) {
  let cleaned = phone.replace(/\D/g, ''); // Hapus semua karakter selain angka
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.slice(1);
  }
  return '+' + cleaned;
}

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: 'ROLE_USER',
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    favorite_roast: {
      type: DataTypes.STRING(60),
      allowNull: true,
    },
    phone_number: {
      type: DataTypes.STRING(30),
      allowNull: true,
      unique: true
    },
    refresh_token_hash: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'users',
    timestamps: true,
    underscored: true,
  }
);

User.beforeValidate((user) => {
    if (user.email) user.email = user.email.trim().toLowerCase();
    if (user.phone_number === "" || user.phone_number == null) {
      user.phone_number = null;
    } else {
      user.phone_number = normalizePhone(user.phone_number);
    }
  });

module.exports = User;