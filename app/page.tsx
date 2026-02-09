import { FaHome } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white font-sans dark:bg-black p-10">
      <main className="flex min-h-screen w-full flex-col items-start justify-start bg-white dark:bg-black sm:items-start">
        
        {/* page title */}
        <p className="text-4xl font-extrabold">Dashboard</p>

        {/* breadcrumb */}
        <div className="flex items-center py-4">
          <FaHome size={20} className="text-gray-400 mr-2" /><p className="text-gray-400 text-xl"> / Home</p>
        </div>

        <section>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis deserunt aut, molestias voluptates similique error repudiandae minima suscipit quia velit consectetur distinctio ut quibusdam dolore magnam cupiditate omnis a! Nulla.</p>  
        </section>        
      </main>
    </div>
  );
}
