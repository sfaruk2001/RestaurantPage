/** We do not need this file since we split our config file into 2 parts for production and development mode.
 *  We also have a common webpack file that contains the info that both prod and dev files share. We used webpack-merge
 


import path from "node:path";

export default {
    mode: "development",
    entry: "./src/index.html",
    output: {
        module: true,
        path: path.resolve(import.meta.dirname, "dist"),
        clean: true,
    },
    devtool: "eval-source-map",
    module: {
        rules: [
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: "asset/resource",
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: 'asset/resource',
            },
        ],
    },
}
*/