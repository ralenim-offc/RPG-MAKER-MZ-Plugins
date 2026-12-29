/*:
 * @target MZ
 * @plugindesc Zooms the map only. The camera and mouse clicks stay accurate.
 *
 * @param zoom
 * @text Zoom factor
 * @type number
 * @decimals 2
 * @min 1
 * @default 2.00
 *
 * @help Set the resolution to 1920x1080 in Database > System 2.
 * UI, pictures and battles are not zoomed.
 */
(() => {
    const zoom = Math.max(1, Number(PluginManager.parameters("MapZoom").zoom || 2));

    const _create = Spriteset_Map.prototype.createLowerLayer;
    Spriteset_Map.prototype.createLowerLayer = function() {
        _create.call(this);
        this._baseSprite.scale.set(zoom, zoom);
    };

    Game_Map.prototype.screenTileX = function() {
        return Math.round((Graphics.width / (this.tileWidth() * zoom)) * 16) / 16;
    };

    Game_Map.prototype.screenTileY = function() {
        return Math.round((Graphics.height / (this.tileHeight() * zoom)) * 16) / 16;
    };

    const _toX = Game_Map.prototype.canvasToMapX;
    Game_Map.prototype.canvasToMapX = function(x) {
        return _toX.call(this, x / zoom);
    };

    const _toY = Game_Map.prototype.canvasToMapY;
    Game_Map.prototype.canvasToMapY = function(y) {
        return _toY.call(this, y / zoom);
    };
})();
