import ProfileCard from './components/ProfileCard';

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-gray-100 via-gray-200 to-gray-300 flex items-center justify-center p-8">
      <div className="flex gap-12 flex-wrap justify-center">
        {/* Dark Card - Liam O'Connor */}
        <ProfileCard
          name="Liam O'Connor"
          title="Visual Artist"
          avatar="/avatars/liam.jpg"
          coverImage="/covers/space-gradient.jpg"
          rating={5.0}
          hours={899}
          monthlyProjects={12}
          tag="Things"
          theme="dark"
        />

        {/* Light Card - Alex Turner */}
        <ProfileCard
          name="Alex Turner"
          title="Creative Director"
          avatar="/avatars/alex.jpg"
          coverImage="/covers/abstract-warm.jpg"
          rating={5.0}
          hours={150}
          monthlyProjects={24}
          tag="Sketch"
          theme="light"
        />
      </div>
    </main>
  );
}
