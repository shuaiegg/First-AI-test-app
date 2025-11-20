import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { StatsGrid } from './components/StatsGrid';
import { AudioFeaturesChart } from './components/AudioFeaturesChart';
import { searchSongStats } from './services/geminiService';
import { SearchResult, SearchStatus } from './types';
import { Sparkles, ExternalLink, AlertCircle, Music4, BarChart3, Radar } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<SearchStatus>(SearchStatus.IDLE);
  const [data, setData] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setStatus(SearchStatus.LOADING);
    setError(null);
    setData(null);

    try {
      const result = await searchSongStats(query);
      setData(result);
      setStatus(SearchStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to retrieve song stats. Please try again later.");
      setStatus(SearchStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-spotify-dark font-sans text-white selection:bg-spotify-green selection:text-black pb-20">
      <Header />

      <main className="container mx-auto px-4 pt-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
            Check Song <span className="text-transparent bg-clip-text bg-gradient-to-r from-spotify-green to-blue-400">Stats</span>
          </h1>
          <p className="text-lg text-spotify-gray max-w-2xl mx-auto">
            Unlock insights about your favorite tracks. View stream counts, popularity scores, and visualize audio features instantly.
          </p>
        </div>

        <SearchBar onSearch={handleSearch} isLoading={status === SearchStatus.LOADING} />

        {status === SearchStatus.ERROR && (
          <div className="max-w-2xl mx-auto p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        )}

        {status === SearchStatus.SUCCESS && data && (
          <div className="animate-fade-in space-y-8">
            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Left Column: Stats & Analysis */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Track Hero */}
                <div className="bg-gradient-to-b from-spotify-light to-spotify-black border border-white/10 rounded-2xl p-6 sm:p-8">
                   <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="w-32 h-32 sm:w-40 sm:h-40 bg-spotify-black rounded-lg shadow-2xl flex items-center justify-center flex-shrink-0 border border-white/5">
                        <Music4 className="w-16 h-16 text-spotify-green" />
                      </div>
                      <div className="flex-1">
                        {data.structuredData ? (
                          <>
                            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-white">{data.structuredData.stats.trackName}</h2>
                            <p className="text-xl text-spotify-gray mb-4">{data.structuredData.stats.artistName}</p>
                            <div className="flex flex-wrap gap-2">
                              <span className="px-3 py-1 bg-spotify-green/20 text-spotify-green rounded-full text-sm font-medium border border-spotify-green/20">
                                {data.structuredData.stats.genre}
                              </span>
                              <span className="px-3 py-1 bg-white/10 text-white rounded-full text-sm font-medium">
                                {data.structuredData.stats.releaseDate}
                              </span>
                            </div>
                          </>
                        ) : (
                          <h2 className="text-2xl font-bold text-white">Analysis Result</h2>
                        )}
                      </div>
                   </div>
                </div>

                {data.structuredData && (
                  <StatsGrid stats={data.structuredData.stats} />
                )}

                {/* AI Analysis Text */}
                <div className="bg-spotify-light rounded-xl p-6 border border-white/5">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    <h3 className="text-xl font-bold text-white">AI Insights</h3>
                  </div>
                  <div className="prose prose-invert max-w-none text-spotify-gray leading-relaxed">
                    {data.textAnalysis.split('\n').map((paragraph, idx) => (
                       <p key={idx} className="mb-4">{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* Sources */}
                {data.groundingChunks && data.groundingChunks.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-spotify-gray uppercase tracking-wider">Sources</h4>
                    <div className="flex flex-wrap gap-2">
                      {data.groundingChunks.map((chunk, idx) => (
                         chunk.web?.uri && (
                          <a
                            key={idx}
                            href={chunk.web.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-spotify-light hover:bg-white/10 border border-white/10 rounded-md text-xs text-spotify-gray hover:text-white transition-colors truncate max-w-[200px]"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {chunk.web.title || new URL(chunk.web.uri).hostname}
                          </a>
                         )
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Visualizations */}
              <div className="space-y-8">
                {data.structuredData?.features && (
                  <AudioFeaturesChart features={data.structuredData.features} />
                )}
                
                {/* Simulated Popularity Info if no chart */}
                <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-white mb-2">Stats Explained</h3>
                    <ul className="space-y-3 text-sm text-spotify-gray">
                      <li className="flex gap-2">
                        <span className="font-bold text-white">Danceability:</span>
                        How suitable a track is for dancing.
                      </li>
                      <li className="flex gap-2">
                        <span className="font-bold text-white">Energy:</span>
                        Intensity and activity measure.
                      </li>
                      <li className="flex gap-2">
                        <span className="font-bold text-white">Valence:</span>
                        Musical positiveness conveyed.
                      </li>
                      <li className="flex gap-2">
                        <span className="font-bold text-white">Acousticness:</span>
                        Confidence the track is acoustic.
                      </li>
                    </ul>
                </div>
              </div>

            </div>
          </div>
        )}

        {status === SearchStatus.IDLE && (
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-50">
             <div className="p-6 bg-spotify-light rounded-xl border border-white/5">
                <div className="w-10 h-10 bg-spotify-green/20 rounded-full flex items-center justify-center mb-4">
                   <BarChart3 className="text-spotify-green w-5 h-5" />
                </div>
                <h3 className="font-bold text-white mb-2">Real-time Stats</h3>
                <p className="text-sm text-spotify-gray">Get estimated stream counts and popularity scores aggregated from the web.</p>
             </div>
             <div className="p-6 bg-spotify-light rounded-xl border border-white/5">
                <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center mb-4">
                   <Sparkles className="text-purple-400 w-5 h-5" />
                </div>
                <h3 className="font-bold text-white mb-2">AI Analysis</h3>
                <p className="text-sm text-spotify-gray">Understand the vibe, cultural context, and history behind the track.</p>
             </div>
             <div className="p-6 bg-spotify-light rounded-xl border border-white/5">
                <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center mb-4">
                   <Radar className="text-blue-400 w-5 h-5" />
                </div>
                <h3 className="font-bold text-white mb-2">Audio Features</h3>
                <p className="text-sm text-spotify-gray">Visualize the sonic DNA of songs with detailed radar charts.</p>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;