const {DataTypes}=require("sequelize");
const{postgres}=require("../config/database");
const productModel=postgres.define("product",{
    id:{
        type:DataTypes.UUID,
        primaryKey: true,
        allowNull:false,
        defaultValue:DataTypes.UUIDV4
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    price:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    quantity:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    description:{
        type:DataTypes.TEXT,
        allowNull:true,
    },
    brand:{
        type:DataTypes.ENUM("NIKE","ADIDAS","PUMA","GOLDSTAR"),
        allowNull:true,
    },
    createby:{
        type:DataTypes.UUID,
        references:{
            model:"auths",
            key:"id",
        },
        allowNull:true,
        onDelete:"CASCADE",
        onUpdate:"CASCADE",

    }
});
module.exports=productModel;