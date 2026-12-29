/*:
 * @target MZ
 * @plugindesc Flat, rounded, modern windows and cursor.
 *
 * @param bgColor
 * @text Background (hex)
 * @default #141824
 *
 * @param bgAlpha
 * @text Background opacity (0-100)
 * @type number
 * @max 100
 * @default 90
 *
 * @param accent
 * @text Accent color (hex)
 * @default #7aa2f7
 *
 * @param radius
 * @text Corner radius
 * @type number
 * @default 14
 */
(() => {
    const p = PluginManager.parameters("ModernUI");
    const hex = (s, d) => parseInt(String(s || d).replace("#", ""), 16);
    const bg = hex(p.bgColor, "#141824");
    const accent = hex(p.accent, "#7aa2f7");
    const alpha = Number(p.bgAlpha || 90) / 100;
    const radius = Number(p.radius || 14);

    const _parts = Window.prototype._refreshAllParts;
    Window.prototype._refreshAllParts = function() {
        _parts.call(this);
        if (!this._modernPanel) {
            this._modernPanel = new PIXI.Graphics();
            this._container.addChildAt(this._modernPanel, 0);
        }
        this._backSprite.visible = false;
        this._frameSprite.visible = false;
        const g = this._modernPanel;
        g.clear();
        if (this._width < 8 || this._height < 8) return;
        g.lineStyle(2, accent, 0.6);
        g.beginFill(bg, alpha);
        g.drawRoundedRect(2, 2, this._width - 4, this._height - 4, radius);
        g.endFill();
    };

    Window.prototype._refreshCursor = function() {
        const sprite = this._cursorSprite;
        const r = this._cursorRect;
        if (!this._modernCursor) {
            this._modernCursor = new PIXI.Graphics();
            sprite.addChild(this._modernCursor);
        }
        for (const child of sprite.children) {
            child.visible = child === this._modernCursor;
        }
        sprite.move(r.x, r.y);
        sprite.visible = r.width > 0 && r.height > 0;
        const g = this._modernCursor;
        g.clear();
        if (!sprite.visible) return;
        g.beginFill(accent, 0.28);
        g.drawRoundedRect(0, 0, r.width, r.height, 8);
        g.endFill();
        g.beginFill(accent, 1);
        g.drawRoundedRect(0, 6, 4, Math.max(4, r.height - 12), 2);
        g.endFill();
    };

    Window_Selectable.prototype.drawBackgroundRect = function(rect) {
        this.contentsBack.fillRect(rect.x, rect.y, rect.width, rect.height, "rgba(255,255,255,0.05)");
    };
})();
