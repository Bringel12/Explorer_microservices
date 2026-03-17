module.exports ={
    plugins:[
        [
            "module-resolveR",
            {
                alias: {
                    "#root": "./src"
                }
            }
        ]
    ],
    presets:[
        [
            "@babel/preset-env",
            {
                targets:{
                    node: "current"
                }
            }
        ]
    ]
};