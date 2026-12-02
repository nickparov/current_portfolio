const { merge } = require("webpack-merge");
const common = require("./webpack.common.js");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = merge(common, {
    mode: "development",
    devtool: "inline-source-map",
    plugins: [
        new HtmlWebpackPlugin({
            title: "Mykyta Portfolio",
            template: "src/index.html",
            filename: "index.html",
            chunks: ["main"],
        }),
        new HtmlWebpackPlugin({
            title: "Resumes | Mykyta Parovyi",
            template: "src/resumes.html",
            filename: "resumes.html",
            chunks: ["resumes"],
        }),
    ],
});
