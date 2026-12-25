const {DataTypes}=require("sequelize");
const {postgres}=require("../config/database");
const authModel=postgres.define("auth",{ 
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
    
        allowNull: false,
        defaultValue:DataTypes.UUIDV4,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    gender: {
        type: DataTypes.ENUM("MALE", "FEMALE", "OTHER"),
        allowNull: true
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    bio: {
        type: DataTypes.TEXT,
        allowNull: true     
    },
    role: {
        type: DataTypes.ENUM("USER", "ADMIN","SUPERADMIN"),
        
        allowNull: false,
    }

});
{paranoid:true}
module.exports = authModel;