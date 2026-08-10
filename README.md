# HTML Splitter & Joiner

A pair of VS Code user tasks to manipulate web apps. 

This relies on standard Node.js and global VS Code Tasks, meaning you don't need to install any heavy, bloated extensions to manage your file structure.

## Prerequisites

Before setting this up, ensure you have the following installed:
* **[Node.js](https://nodejs.org/en/download):** Required to run the local JavaScript parsing scripts.
* **Visual Studio Code:** This utility integrates directly with VS Code's global task runner and keyboard shortcuts.

## Installation

1. Download the *html-alchemy* folder to a permanent location on your machine. This should be a global utility folder, not inside a specific project repository.
2. Open a terminal in the new *html-alchemy* folder and run the following commands to install *node-html-parser*:
    ```bash
    cd C:/utils/html-tools
    npm install node-html-parser
    ```
3. Open VS Code and then open the Command Palette (ctrl/cmd+shift+p).
4. Search for *Tasks: Open User Tasks*.
5. Add the following objects to the "tasks" array. Replace <PATH_TO_YOUR_CLONED_DIRECTORY> with the actual path to where you placed the *html-alchemy* folder downloaded in step 1 (e.g., C:/utils/html-alchemy). (You could also copy and paste the contecnts of the *tasks.json* file provided in this repository.)
    ```json
    {
        "version": "2.0.0",
        "tasks": [
            {
                "label": "Split Inline HTML/CSS/JS",
                "type": "shell",
                "command": "node <PATH_TO_YOUR_CLONED_DIRECTORY>/split.js \"${file}\"",
                "presentation": {
                    "reveal": "silent",
                    "panel": "shared",
                    "clear": true
                },
                "problemMatcher": []
            },
            {
                "label": "Join External HTML/CSS/JS",
                "type": "shell",
                "command": "node <PATH_TO_YOUR_CLONED_DIRECTORY>/join.js \"${file}\"",
                "presentation": {
                    "reveal": "silent",
                    "panel": "shared",
                    "clear": true
                },
                "problemMatcher": []
            }
        ]
    }
    ```
6. Save the *tasks.json* file and close it.

## Usage

1. Open any HTML file in VS Code.
2. Press ctrl/cmd+shift+p to open the Command Palette.
3. Search for "run task" and choose "Tasks: Run Task".
- To split an index.html file into three files:
4. Type "split" and choose "Split Inline HTML/CSS/JS" to split the file. Inline style blocks will be extracted to a new style.css file and inline script blocks will be extracted to a new script.js file. The active HTML file will be automatically updated with external links.
- To join a set of index.html, style.css, and script.js files into one index.html file with an inline style block and an inline script block:
4. Type "join" and choose "Join External HTML/CSS/JS". Local stylesheet and script references will be replaced with inline blocks containing their code. The original .css and .js files will be left intact and can be deleted or moved.

### Note on JavaScript *defer*
When splitting, the new script tag is placed at the bottom of the body and includes the defer attribute for safe DOM manipulation.