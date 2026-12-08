import Card from './ui/Card';

export default function UserCard({ user }) {
  const city = user.address?.city ?? 'Unknown city';
  const company = user.company?.name ?? 'Unknown company';
  const latitude = user.address?.geo?.lat ?? 'Unknown latitude';
  const longitude = user.address?.geo?.lng ?? 'Unknown longitude';

  return (
    <Card title={user.name} footer={<span className="coordinates">{latitude} · {longitude}</span>}>
      <a className="user-email" href={`mailto:${user.email}`}>{user.email}</a>
      <dl className="user-details">
        <dt>City</dt><dd>{city}</dd>
        <dt>Company</dt><dd>{company}</dd>
      </dl>
    </Card>
  );
}
