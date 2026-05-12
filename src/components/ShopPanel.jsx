export default function ShopPanel({ weapons, player, currentWeapon, buyWeapon, equipWeapon, disabled }) {
  return (
    <section className="panel">
      <div className="panel-header shop-header">
        <div>
          <h2>Shop Senjata</h2>
          <p>
            Coin: {player.coins} • Equipped: {currentWeapon.name}
          </p>
        </div>
      </div>

      <div className="shop-grid">
        {weapons.map((weapon) => {
          const owned = player.ownedWeapons.includes(weapon.id);
          const equipped = player.equippedWeaponId === weapon.id;
          const canBuy = player.coins >= weapon.cost;

          return (
            <article key={weapon.id} className="shop-card">
              <div className="button-title">{weapon.name}</div>
              <div className="choice-meta">Cost: {weapon.cost} Coin</div>
              <div className="choice-meta">
                ATK +{weapon.attackBonus} • MAG +{weapon.magicBonus} • CRIT +{weapon.critBonus}%
              </div>
              <p>{weapon.description}</p>

              {equipped ? (
                <button type="button" disabled className="primary-button full-width-button">
                  Equipped
                </button>
              ) : owned ? (
                <button type="button" disabled={disabled} onClick={() => equipWeapon(weapon.id)} className="primary-button full-width-button">
                  Equip
                </button>
              ) : (
                <button
                  type="button"
                  disabled={disabled || !canBuy}
                  onClick={() => buyWeapon(weapon.id)}
                  className="primary-button full-width-button"
                >
                  Buy
                </button>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
