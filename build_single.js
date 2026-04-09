const fs = require('fs');
const path = require('path');

const root = __dirname;

const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf-8');
let js = fs.readFileSync(path.join(root, 'app.js'), 'utf-8');
const imgBuf = fs.readFileSync(path.join(root, 'hero.png'));
const imgB64 = imgBuf.toString('base64');
const imgSrc = `data:image/png;base64,${imgB64}`;

// Patch the JS hero image reference to use embedded base64
js = js.replace('./hero.png', imgSrc);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SmartServerless ETL | Auto-Optimizing Data Pipeline</title>
    <meta name="description" content="Intelligent serverless ETL pipeline that automatically selects optimal cloud compute.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
${css}
    </style>
</head>
<body>
    <div class="app-container">
        <!-- Sidebar Navigation -->
        <aside class="sidebar" id="sidebar">
            <div class="sidebar-header">
                <div class="logo">
                    <div class="logo-icon">
                        <i class="fas fa-bolt"></i>
                    </div>
                    <span class="logo-text">SmartETL</span>
                </div>
            </div>

            <nav class="sidebar-nav">
                <ul>
                    <li class="nav-item active" data-page="home">
                        <i class="fas fa-home"></i>
                        <span>Home</span>
                    </li>
                    <li class="nav-item" data-page="upload">
                        <i class="fas fa-cloud-upload-alt"></i>
                        <span>Upload</span>
                    </li>
                    <li class="nav-item" data-page="dashboard">
                        <i class="fas fa-chart-pie"></i>
                        <span>Dashboard</span>
                    </li>
                    <li class="nav-item" data-page="logs">
                        <i class="fas fa-list-ul"></i>
                        <span>Logs</span>
                    </li>
                </ul>
            </nav>

            <div class="sidebar-footer">
                <div class="user-profile">
                    <div class="avatar">AS</div>
                    <div class="user-info">
                        <span class="user-name">Demo User</span>
                        <span class="user-status">Pro Plan</span>
                    </div>
                </div>
            </div>
        </aside>

        <!-- Main Content Area -->
        <main class="main-content">
            <header class="top-bar">
                <div class="search-bar">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Search pipelines...">
                </div>
                <div class="top-bar-actions">
                    <button class="notification-btn">
                        <i class="far fa-bell"></i>
                        <span class="badge"></span>
                    </button>
                    <button class="settings-btn">
                        <i class="fas fa-cog"></i>
                    </button>
                </div>
            </header>

            <div id="content-area" class="content-area">
                <!-- Content injected by JavaScript -->
            </div>
        </main>
    </div>

    <script>
${js}
    </script>
</body>
</html>`;

const outPath = path.join(root, 'smartetl_all_in_one.html');
fs.writeFileSync(outPath, html, 'utf-8');

const sizeKB = (fs.statSync(outPath).size / 1024).toFixed(1);
console.log(`Done! Written to: ${outPath}`);
console.log(`File size: ${sizeKB} KB`);
