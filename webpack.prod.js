const CompressionPlugin = require("compression-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const common = require("./webpack.common.js");
const { merge } = require("webpack-merge");

const htmlMinify = {
    collapseWhitespace: true,
    removeComments: true,
    removeRedundantAttributes: true,
    removeScriptTypeAttributes: true,
    removeStyleLinkTypeAttributes: true,
    useShortDoctype: true,
};

module.exports = merge(common, {
    mode: "production",
    devtool: false,
    optimization: {
        minimizer: [new CssMinimizerPlugin()],
    },
    plugins: [
        new CompressionPlugin({
            algorithm: "gzip",
            test: /\.(js|css|html|svg)$/,
            threshold: 10240,
            minRatio: 0.8,
        }),
        new HtmlWebpackPlugin({
            title: "Mykyta Portfolio",
            template: "./src/index.html",
            filename: "index.html",
            chunks: ["main"],
            minify: htmlMinify,
        }),
        new HtmlWebpackPlugin({
            title: "Resumes | Mykyta Parovyi",
            template: "./src/resumes.html",
            filename: "resumes.html",
            chunks: ["resumes"],
            minify: htmlMinify,
        }),
    ],
});
