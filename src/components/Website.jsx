export default function Website({ website }) {
  return (
    <div>
      <p>Назва сайту: {website.siteName}</p>
      <p>URL: <a href={website.url}>{website.url}</a></p>
    </div>
  );
}