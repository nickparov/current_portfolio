const CopyPlugin = require("copy-webpack-plugin");
const path = require("path");

module.exports = {
    entry: {
        main: "./src/index.js",
        resumes: "./src/resumes.js",
    },
    plugins: [
        new CopyPlugin({
            patterns: [
                { from: "src/favicons/favicon.ico", to: "favicon.ico" },
                { from: "resumes", to: "resumes" },
            ],
        }),
    ],
    output: {
        filename: "[name].[contenthash].js",
        path: path.resolve(__dirname, "build"),
    },
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.(png|svg|jpg|gif|pdf)$/,
                use: [
                    {
                        loader: "file-loader",
                        options: {
                            name: "[name].[ext]",
                        },
                    },
                ],
            },
        ],
    },
};
