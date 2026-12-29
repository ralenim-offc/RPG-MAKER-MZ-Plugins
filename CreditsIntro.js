/*:
 * @target MZ
 * @plugindesc Short credits screen that fades in and out before the title.
 *
 * @param lines
 * @text Credit lines
 * @type string[]
 * @default ["A game by Your Name","Made with RPG Maker MZ"]
 *
 * @param fade
 * @text Fade frames (60 = 1 s)
 * @type number
 * @min 1
 * @default 45
 *
 * @param hold
 * @text Hold frames
 * @type number
 * @default 90
 *
 * @param fontSize
 * @text Font size
 * @type number
 * @default 48
 */
(() => {
    const p = PluginManager.parameters("CreditsIntro");
    const lines = JSON.parse(p.lines || '["A game by Your Name"]');
    const fade = Math.max(1, Number(p.fade || 45));
    const hold = Number(p.hold || 90);
    const size = Number(p.fontSize || 48);

    class Scene_Credits extends Scene_Base {
        create() {
            super.create();
            const bitmap = new Bitmap(Graphics.width, Graphics.height);
            bitmap.fontFace = "rmmz-mainfont, sans-serif";
            bitmap.fontSize = size;
            const lh = size * 1.6;
            const top = (Graphics.height - lh * lines.length) / 2;
            lines.forEach((text, i) => {
                bitmap.drawText(text, 0, top + lh * i, Graphics.width, lh, "center");
            });
            this._text = new Sprite(bitmap);
            this._text.opacity = 0;
            this.addChild(this._text);
            this._frame = 0;
        }

        update() {
            super.update();
            const f = ++this._frame;
            const end = fade * 2 + hold;
            this._text.opacity = 255 * Math.max(0, Math.min(1, f / fade, (end - f) / fade));
            // Confirm, cancel or click jumps to the fade-out.
            const skip = Input.isTriggered("ok") || Input.isTriggered("cancel") || TouchInput.isTriggered();
            if (skip && f < fade + hold) this._frame = fade + hold;
            if (f >= end) SceneManager.goto(Scene_Title);
        }
    }

    const _start = Scene_Boot.prototype.startNormalGame;
    Scene_Boot.prototype.startNormalGame = function() {
        _start.call(this);
        SceneManager.goto(Scene_Credits);
    };
})();
