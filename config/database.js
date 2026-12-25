const{ Sequelize}=require("sequelize");
const postgres= new Sequelize("postgres","postgres","postgres",{
    dialect:"postgres",
    port:5432,
    host:"localhost",
    logging:false
}); //1st-dbname, 2nd-db-username, 3rd-db-password

const connectDB=async()=>{
    try{
        await postgres.authenticate();
        console.log("Connected  database successfully");
        await postgres.sync({alter:true});

        console.log("postgres synced successfully")
    } catch (error) {
        console.error(`Error connecting to database: ${error.message}`);
    }
};

module.exports={postgres, connectDB};
