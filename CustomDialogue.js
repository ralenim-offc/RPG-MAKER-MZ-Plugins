/*:
 * @target MZ
 * @plugindesc Custom message box, name box and choice box. Place BELOW ModernUI.
 *
 * @param width
 * @text Message width
 * @type number
 * @default 1400
 *
 * @param margin
 * @text Margin from screen edge
 * @type number
 * @default 30
 *
 * @param fontSize
 * @text Font size
 * @type number
 * @default 30
 *
 * @param textColor
 * @text Text color
 * @default #ffffff
 *
 * @param bgColor
 * @text Box color (hex)
 * @default #1b1420
 *
 * @param bgAlpha
 * @text Box opacity (0-100)
 * @type number
 * @max 100
 * @default 92
 *
 * @param borderColor
 * @text Border color (hex)
 * @default #e0a96d
 *
 * @param radius
 * @text Corner radius
 * @type number
 * @default 20
 *
 * @param choiceCenter
 * @text Center the choice box
 * @type boolean
 * @default true
 *
 * @param choiceWidth
 * @text Minimum choice width
 * @type number
 * @default 500
 */
(() => {
    const p = PluginManager.parameters("CustomDialogue");
    const hex = (s, d) => parseInt(String(s || d).replace("#", ""), 16);
    const width = Number(p.width || 1400);
    const margin = Number(p.margin || 30);
    const fontSize = Number(p.fontSize || 30);
    const textColor = p.textColor || "#ffffff";
    const bg = hex(p.bgColor, "#1b1420");
    const border = hex(p.borderColor, "#e0a96d");
    const alpha = Number(p.bgAlpha || 92) / 100;
    const radius = Number(p.radius || 20);
    const center = p.choiceCenter !== "false";
    const choiceWidth = Number(p.choiceWidth || 500);

    for (const cls of [Window_Message, Window_NameBox, Window_ChoiceList]) {
        const _parts = cls.prototype._refreshAllParts;
        cls.prototype._refreshAllParts = function() {
            _parts.call(this);
            if (!this._dialoguePanel) {
                this._dialoguePanel = new PIXI.Graphics();
                this._container.addChildAt(this._dialoguePanel, 0);
            }
            if (this._modernPanel) this._modernPanel.visible = false;
            this._backSprite.visible = false;
            this._frameSprite.visible = false;
            const g = this._dialoguePanel;
            g.clear();
            if (this._width < 8 || this._height < 8) return;
            g.lineStyle(3, border, 1);
            g.beginFill(bg, alpha);
            g.drawRoundedRect(2, 2, this._width - 4, this._height - 4, radius);
            g.endFill();
        };
    }

    Scene_Message.prototype.messageWindowRect = function() {
        const ww = Math.min(width, Graphics.boxWidth);
        const wh = this.calcWindowHeight(4, false) + 8;
        return new Rectangle((Graphics.boxWidth - ww) / 2, 0, ww, wh);
    };

    const _place = Window_Message.prototype.updatePlacement;
    Window_Message.prototype.updatePlacement = function() {
        _place.call(this);
        if (this._positionType === 2) this.y -= margin;
        if (this._positionType === 0) this.y += margin;
    };

    const _font = Window_Message.prototype.resetFontSettings;
    Window_Message.prototype.resetFontSettings = function() {
        _font.call(this);
        this.contents.fontSize = fontSize;
    };

    Window_Message.prototype.resetTextColor = function() {
        this.changeTextColor(textColor);
    };

    const _choiceW = Window_ChoiceList.prototype.windowWidth;
    Window_ChoiceList.prototype.windowWidth = function() {
        return Math.min(Graphics.boxWidth, Math.max(choiceWidth, _choiceW.call(this)));
    };

    const _choiceX = Window_ChoiceList.prototype.windowX;
    Window_ChoiceList.prototype.windowX = function() {
        return center ? (Graphics.boxWidth - this.windowWidth()) / 2 : _choiceX.call(this);
    };

    const _choiceY = Window_ChoiceList.prototype.windowY;
    Window_ChoiceList.prototype.windowY = function() {
        if (!center) return _choiceY.call(this);
        const msg = this._messageWindow;
        const h = this.windowHeight();
        const lowest = msg.y >= Graphics.boxHeight / 2 ? msg.y - h - 10 : Graphics.boxHeight - h;
        return Math.max(0, Math.min((Graphics.boxHeight - h) / 2, lowest));
    };
})();
