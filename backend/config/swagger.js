import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
    definition:{
        openapi:'3.0.0',
        info:{
            title:"Employee Management API",
            version: "1.0.0",
            description:"API documentation for Employee Management API"
        },
        servers:[
            {
                url:"http://localhost:5000"
            },
        ],
        components:{
            securitySchemes:{
                bearerAuth:{
                    type:"http",
                    scheme:"bearer",
                    bearerFormat:"JWT"
                },
            },
        },
        schemas:{
            Employee:{
                type:'object',
                properties:{
                    id:{type:'integer',example:1},
                    name:{type:'string',example:'sridhar'},
                    email:{type:'string',example:'sridhar@gmail.com'},
                    age:{type:'integer',example:25},
                    address:{type:'string',example:'Tamilnadu'},
                    salary:{type:'integer',example:25000},
                    departments:{
                        type:'array',
                        items:{type:'integer'},
                        example:[1,2],
                    },
                },
            },

            EmployeeWithDeptNames: {
                type:'object',
                properties:{
                    id:{type:'integer',example:1},
                    name:{type:'string'},
                    email:{type:'string'},
                    age:{type:'integer'},
                    address:{type:'string'},
                    salary:{type:'integer'},
                    departments:{
                        type:'string',
                        example:'HR,Marketing'
                    },
                },
            },
        },
        security:[
            {
                bearerAuth:[],
            },
        ],
    },
    apis:["./routes/hr.js",
          "./routes/employee.js",
          "./routes/department.js"
    ]
};

const swaggerSpec= swaggerJSDoc(swaggerOptions);

export default swaggerSpec;