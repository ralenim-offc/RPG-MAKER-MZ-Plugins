/*:
 * @target MZ
 * @plugindesc Blurs the map (not pictures or UI) while a message is shown.
 *
 * @param strength
 * @text Blur strength
 * @type number
 * @default 6
 *
 * @param fade
 * @text Fade frames
 * @type number
 * @min 1
 * @default 20
 *
 * @param disableSwitch
 * @text Switch that disables blur
 * @type switch
 * @default 0
 */
(() => {
    const p = PluginManager.parameters("DialogueBlur");
    const strength = Number(p.strength || 6);
    const fade = Math.max(1, Number(p.fade || 20));
    const off = Number(p.disableSwitch || 0);

    const _create = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _create.call(this);
        this._dialogueBlur = new PIXI.filters.BlurFilter(0, 4);
        this._dialogueBlur.repeatEdgePixels = true;
        this._dialogueBlur.enabled = false;
        this._blurAmount = 0;
        this._baseSprite.filters = [...(this._baseSprite.filters || []), this._dialogueBlur];
    };

    const _update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _update.call(this);
        const active = $gameMessage.isBusy() && !(off && $gameSwitches.value(off));
        const step = strength / fade;
        this._blurAmount = active
            ? Math.min(strength, this._blurAmount + step)
            : Math.max(0, this._blurAmount - step);
        this._dialogueBlur.blur = this._blurAmount;
        this._dialogueBlur.enabled = this._blurAmount > 0;
    };
})();
