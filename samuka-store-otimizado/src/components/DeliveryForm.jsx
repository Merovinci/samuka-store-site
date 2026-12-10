export default function DeliveryForm({ name, onNameChange, error }) {
  return (
    <div className="bg-bg-soft border border-zinc-800 rounded-2xl p-4 mb-4">
      <p className="text-xs text-zinc-400 mb-3">
        Antes de finalizar, precisamos do seu nome:
      </p>

      <label htmlFor="customer-name" className="block text-xs text-zinc-500 mb-1.5">
        Seu nome
      </label>
      <input
        id="customer-name"
        type="text"
        maxLength={60}
        autoComplete="name"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="Nome completo"
        className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none focus:border-gold/60 mb-3"
      />

      <p className="text-xs text-zinc-300 leading-relaxed">
        Após confirmar o pedido o mesmo deverá ser postado em até 4 dias
      </p>

      {error && <p className="text-red-400 text-xs mt-3">{error}</p>}
    </div>
  );
}
