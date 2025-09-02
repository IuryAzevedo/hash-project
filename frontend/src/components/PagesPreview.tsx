interface Props {
  pages: any;
}

export default function PagesPreview({ pages }: Props) {
  return (
    <div className="card">
      <h2>📖 Páginas</h2>
      <p>Primeira Página (ID {pages.firstPage?.id})</p>
      <p>{pages.firstPage?.words.slice(0, 10).join(", ")}...</p>
      <p>Última Página (ID {pages.lastPage?.id})</p>
      <p>{pages.lastPage?.words.slice(0, 10).join(", ")}...</p>
    </div>
  );
}
