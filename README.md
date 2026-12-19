# Display Stand Builder

Starter for **Build with AR/VR · Module 1 · Build a Grouped 3D Display Using Primitives**.

You build a 3D display stand from A-Frame primitives, grouped under one parent entity. The scene, camera, lights, fixed views and the **Scene Check** panel are already set up. You only write code inside the `STUDENT SCENE` block of `index.html`.

## 1. Get your own copy

Click **Use this template**, then **Create a new repository** in your own GitHub account. Then clone it:

```bash
git clone https://github.com/<your-username>/arvr-display-stand-starter.git
cd arvr-display-stand-starter
code .
```

Replace `<your-username>` with your GitHub username. If the `code` command does not work, open VS Code and use **File → Open Folder**.

## 2. Open the scene in your browser

Use any **one** of these:

| Option | How |
|---|---|
| **Live Server** (recommended) | In VS Code, install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**. The page reloads every time you save. |
| **Python** | Run `python3 -m http.server 8000` in this folder, then open http://localhost:8000 |
| **Double-click** | Open `index.html` directly in Chrome. This works for this project, but you must reload by hand after each save. |

You should see a light floor, a grey **stage mat** in the middle, a **height ruler** on the right, the **View** buttons at the top left and the **Scene Check** panel at the top right saying *Nothing inside STUDENT SCENE yet.*

## 3. What you can and cannot edit

| Part | Edit it? |
|---|---|
| The `STUDENT SCENE` block in `index.html` | **Yes. All your work goes here.** |
| The `SHELL` block in `index.html` | No |
| `shell/shell.js`, `shell/shell.css` | No |

## 4. The stage

| Rule | Value |
|---|---|
| Parent position | Exactly `0 0 -3`, the centre of the stage |
| Footprint | Inside the 1.2 m x 1.2 m stage mat |
| Total height | 0.6 m to 1.6 m |
| Parts | At least 3: a base, a support and a display object |

## 5. The Scene Check panel

The panel re-checks your scene every second. Each line turns green when it passes. When something fails, the small grey line under it tells you what to fix. The panel also shows your stand's height, footprint and parent transforms.

Use **Front**, **Side** and **Angled** to look at your stand from three fixed angles. Press **Ctrl + Alt + I** (Mac: **Control + Option + I**) to open the A-Frame Inspector. Inspector changes are not saved to your file.

## 6. Save your work

```bash
git add index.html
git commit -m "Build grouped display stand"
git push
```
