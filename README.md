# 陈建的个人作品集

这是一个中文静态网站，首页为 `index.html`。十个页面均可单独打开。图片、样式和交互脚本保存在 `assets/` 中，资源路径相对于各页面。

## 发布到 GitHub Pages

1. 将压缩包解压，把里面的网页、`assets/` 目录和 `.nojekyll` 文件提交到 GitHub 仓库的 `main` 分支。请让 `index.html` 位于仓库根目录。
2. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 下将 **Source** 设为 **Deploy from a branch**。
3. 选择 **main** 和 **/(root)**，点击 **Save**。首次部署成功后，在 Pages 设置页点击 **Visit site**。

若仓库名为 `用户名.github.io`，站点位于个人域名根路径。使用普通项目仓库时，网址会包含仓库名。这套页面支持两种路径。[GitHub Pages 发布说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 修改内容

首页和个人简介分别位于 `index.html` 与 `about.html`，邮箱入口位于 `contact.html`。项目列表为 `work.html`，四篇案例分别为 `homie.html`、`career.html`、`community.html` 和 `edge.html`。更新后将改动提交到发布分支即可。
