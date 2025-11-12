import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { BlogHome } from "./components/BlogHome";
import { BlogPost } from "./components/BlogPost";
import { CreatePost } from "./components/CreatePost";
import { MyPosts } from "./components/MyPosts";
import { useState } from "react";

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'post' | 'create' | 'my-posts'>('home');
  const [selectedPostSlug, setSelectedPostSlug] = useState<string>('');

  const loggedInUser = useQuery(api.auth.loggedInUser);

  const navigateToPost = (slug: string) => {
    setSelectedPostSlug(slug);
    setCurrentView('post');
  };

  const navigateToHome = () => {
    setCurrentView('home');
    setSelectedPostSlug('');
  };

  const navigateToCreate = () => {
    setCurrentView('create');
  };

  const navigateToMyPosts = () => {
    setCurrentView('my-posts');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <button 
                onClick={navigateToHome}
                className="text-2xl font-bold text-blue-600 hover:text-blue-700"
              >
                TechBlog
              </button>
              <nav className="hidden md:flex space-x-6">
                <button 
                  onClick={navigateToHome}
                  className={`text-gray-600 hover:text-gray-900 ${currentView === 'home' ? 'text-blue-600 font-medium' : ''}`}
                >
                  Home
                </button>
                <Authenticated>
                  <button 
                    onClick={navigateToCreate}
                    className={`text-gray-600 hover:text-gray-900 ${currentView === 'create' ? 'text-blue-600 font-medium' : ''}`}
                  >
                    Write
                  </button>
                  <button 
                    onClick={navigateToMyPosts}
                    className={`text-gray-600 hover:text-gray-900 ${currentView === 'my-posts' ? 'text-blue-600 font-medium' : ''}`}
                  >
                    My Posts
                  </button>
                </Authenticated>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Authenticated>
                <span className="text-sm text-gray-600">
                  Welcome, {loggedInUser?.name || loggedInUser?.email || 'User'}
                </span>
                <SignOutButton />
              </Authenticated>
              <Unauthenticated>
                <button 
                  onClick={() => setCurrentView('home')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Sign In
                </button>
              </Unauthenticated>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentView === 'home' && (
          <div>
            <Unauthenticated>
              <div className="mb-8 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to TechBlog</h1>
                <p className="text-xl text-gray-600 mb-8">
                  Discover insights, tutorials, and thoughts on web development and technology
                </p>
                <div className="max-w-md mx-auto">
                  <SignInForm />
                </div>
              </div>
            </Unauthenticated>
            <BlogHome onPostClick={navigateToPost} />
          </div>
        )}
        
        {currentView === 'post' && (
          <BlogPost slug={selectedPostSlug} onBack={navigateToHome} />
        )}
        
        {currentView === 'create' && (
          <Authenticated>
            <CreatePost onBack={navigateToHome} onSuccess={navigateToMyPosts} />
          </Authenticated>
        )}
        
        {currentView === 'my-posts' && (
          <Authenticated>
            <MyPosts onPostClick={navigateToPost} onBack={navigateToHome} />
          </Authenticated>
        )}
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 TechBlog. Built with React and Convex.</p>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}
