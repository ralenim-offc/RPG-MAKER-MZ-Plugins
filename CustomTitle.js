/*:
 * @target MZ
 * @plugindesc Customize the title background, title and buttons.
 *
 * @param background
 * @text Background image
 * @type file
 * @dir img/titles1
 *
 * @param titleText
 * @text Title text (empty = game title)
 *
 * @param titleImage
 * @text Title image (replaces text)
 * @type file
 * @dir img/pictures
 *
 * @param titleSize
 * @type number
 * @default 96
 *
 * @param titleColor
 * @default #ffffff
 *
 * @param titleY
 * @type number
 * @default 200
 *
 * @param buttonWidth
 * @type number
 * @default 420
 *
 * @param buttonHeight
 * @type number
 * @default 64
 *
 * @param buttonX
 * @text Buttons X offset from center
 * @type number
 * @min -2000
 * @default 0
 *
 * @param buttonY
 * @text Buttons top Y
 * @type number
 * @default 620
 *
 * @param horizontal
 * @text Buttons in a row
 * @type boolean
 * @default false
 *
 * @param transparent
 * @text Hide button window
 * @type boolean
 * @default false
 *
 * @param newGame
 * @text New Game label
 *
 * @param continueLabel
 * @text Continue label
 *
 * @param options
 * @text Options label
 *
 * @help Title music is set in Database > System.
 */
(() => {
    const p = PluginManager.parameters("CustomTitle");
    const num = (key, d) => (p[key] ? Number(p[key]) : d);
    const row = p.horizontal === "true";

    const _background = Scene_Title.prototype.createBackground;
    Scene_Title.prototype.createBackground = function() {
        if (!p.background) return _background.call(this);
        this._backSprite1 = new Sprite(ImageManager.loadTitle1(p.background));
        this._backSprite2 = new Sprite();
        this.addChild(this._backSprite1);
        this.addChild(this._backSprite2);
    };

    Scene_Title.prototype.createForeground = function() {
        this._gameTitleSprite = new Sprite(new Bitmap(Graphics.width, Graphics.height));
        this.addChild(this._gameTitleSprite);
        if (p.titleImage) {
            const image = new Sprite(ImageManager.loadPicture(p.titleImage));
            image.anchor.set(0.5, 0.5);
            image.move(Graphics.width / 2, num("titleY", 200));
            this.addChild(image);
        } else if (p.titleText || $dataSystem.optDrawTitle) {
            this.drawGameTitle();
        }
    };

    Scene_Title.prototype.drawGameTitle = function() {
        const bitmap = this._gameTitleSprite.bitmap;
        const size = num("titleSize", 96);
        bitmap.fontFace = $gameSystem.mainFontFace();
        bitmap.fontSize = size;
        bitmap.textColor = p.titleColor || "#ffffff";
        bitmap.outlineColor = "black";
        bitmap.outlineWidth = 8;
        const y = num("titleY", 200) - size;
        bitmap.drawText(p.titleText || $dataSystem.gameTitle, 0, y, Graphics.width, size * 2, "center");
    };

    Window_TitleCommand.prototype.itemHeight = function() {
        return num("buttonHeight", 64);
    };

    Window_TitleCommand.prototype.maxCols = function() {
        return row ? 3 : 1;
    };

    const _list = Window_TitleCommand.prototype.makeCommandList;
    Window_TitleCommand.prototype.makeCommandList = function() {
        _list.call(this);
        const labels = { newGame: p.newGame, continue: p.continueLabel, options: p.options };
        for (const command of this._list) {
            if (labels[command.symbol]) command.name = labels[command.symbol];
        }
    };

    Scene_Title.prototype.commandWindowRect = function() {
        const ww = Math.min(Graphics.boxWidth, num("buttonWidth", 420) * (row ? 3 : 1));
        const wh = num("buttonHeight", 64) * (row ? 1 : 3) + $gameSystem.windowPadding() * 2;
        const offsetY = (Graphics.height - Graphics.boxHeight) / 2;
        const wx = (Graphics.boxWidth - ww) / 2 + num("buttonX", 0);
        return new Rectangle(wx, num("buttonY", 620) - offsetY, ww, wh);
    };

    const _command = Scene_Title.prototype.createCommandWindow;
    Scene_Title.prototype.createCommandWindow = function() {
        _command.call(this);
        if (p.transparent === "true") this._commandWindow.setBackgroundType(2);
    };
})();
