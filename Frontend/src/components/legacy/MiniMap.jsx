import React from 'react';

export default function MiniMap({ avatarPos, avatarRotation, buildings, onTeleport }) {
  // Coordonnées du monde : de -30 à +30
  // Dimensions du radar : 130px x 130px (centre à 65, 65)
  const mapSize = 130;
  const center = mapSize / 2;
  const scale = (mapSize - 20) / 60; // 60m d'envergure

  const getMapCoords = (worldX, worldZ) => {
    return {
      x: center + worldX * scale,
      y: center + worldZ * scale
    };
  };

  const avatarCoords = avatarPos ? getMapCoords(avatarPos.x, avatarPos.z) : { x: center, y: center };

  return (
    <div className="minimap-container" title="Radar du monde ouvert - Cliquez pour vous téléporter">
      <div className="minimap-radar">
        {/* Cercles de portée */}
        <div className="radar-circle radar-c1" />
        <div className="radar-circle radar-c2" />
        <div className="radar-axis-x" />
        <div className="radar-axis-y" />

        {/* Bâtiments sur le radar */}
        {buildings.map((b) => {
          const coords = getMapCoords(b.position[0], b.position[2]);
          return (
            <div
              key={b.id}
              className="radar-blip-building"
              style={{
                left: `${coords.x}px`,
                top: `${coords.y}px`,
                backgroundColor: b.color,
                boxShadow: `0 0 6px ${b.accentColor}`
              }}
              onClick={(e) => {
                e.stopPropagation();
                onTeleport(b.position);
              }}
              title={b.name}
            />
          );
        })}

        {/* Blip de l'avatar au centre */}
        <div
          className="radar-blip-player"
          style={{
            left: `${avatarCoords.x}px`,
            top: `${avatarCoords.y}px`,
            transform: `translate(-50%, -50%) rotate(${-(avatarRotation || 0)}rad)`
          }}
        >
          <div className="player-pointer" />
        </div>
      </div>
      <div className="minimap-label">RADAR ACTIF</div>
    </div>
  );
}
