// A importação incorreta da API foi removida.

export default function Sidebar() {
  return (
    <div className="flex-[3] h-[calc(100vh-50px)] overflow-y-auto sticky top-12">
      <div className="p-5">
        <ul className="p-0 m-0 list-none">
          {/* Itens da lista do Sidebar */}
        </ul>
        <button className="w-40 border-none p-2.5 rounded-md font-medium">
          Mostrar Mais
        </button>
        <hr className="my-5" />
        <ul className="p-0 m-0 list-none">
          {/* Amigos */}
        </ul>
      </div>
    </div>
  );
}
