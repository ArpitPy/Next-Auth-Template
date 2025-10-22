import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (!data?.user) {
        router.push('/login');
      } else {
        setUser(data.user);
      }
    })();
  }, [router]);

  async function logout() {
    await fetch('/api/auth/logout');
    router.push('/login');
  }

  if (!user) return <p>Loading...</p>;

  return (
    <main style={{ padding: 20 }}>
      <h1>Profile</h1>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Name:</strong> {user.name}</p>
      <button onClick={logout}>Logout</button>
    </main>
  );
}
