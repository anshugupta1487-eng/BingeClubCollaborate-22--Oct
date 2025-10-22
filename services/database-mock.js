// Mock database service for testing purposes
// This simulates database operations without requiring Supabase

class MockDatabaseService {
    constructor() {
        // Mock data storage
        this.movies = [];
        this.ratings = [];
        this.userProfiles = [];
        this.searchHistory = [];
        
        // Initialize with some sample data
        this.initializeMockData();
    }

    initializeMockData() {
        // Add some mock user profiles
        this.userProfiles = [
            {
                id: 1,
                user_id: 'user-1',
                display_name: 'Alice Johnson',
                email: 'alice@example.com',
                photo_url: 'https://via.placeholder.com/50/667eea/ffffff?text=A'
            },
            {
                id: 2,
                user_id: 'user-2',
                display_name: 'Bob Smith',
                email: 'bob@example.com',
                photo_url: 'https://via.placeholder.com/50/764ba2/ffffff?text=B'
            },
            {
                id: 3,
                user_id: 'user-3',
                display_name: 'Carol Davis',
                email: 'carol@example.com',
                photo_url: 'https://via.placeholder.com/50/28a745/ffffff?text=C'
            }
        ];

        // Add some mock movies
        this.movies = [
            {
                id: 1,
                title: 'The Matrix',
                year: '1999',
                plot: 'A computer hacker learns about the true nature of reality.',
                imdb_id: 'tt0133093',
                poster_url: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzU1YzE2XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
                genre: 'Action, Sci-Fi',
                director: 'Lana Wachowski, Lilly Wachowski',
                actors: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss',
                imdb_rating: '8.7',
                imdb_votes: '1,800,000',
                type: 'movie',
                user_id: 'user-1',
                created_at: new Date('2024-01-15').toISOString()
            },
            {
                id: 2,
                title: 'Inception',
                year: '2010',
                plot: 'A thief who steals corporate secrets through dream-sharing technology.',
                imdb_id: 'tt1375666',
                poster_url: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
                genre: 'Action, Sci-Fi, Thriller',
                director: 'Christopher Nolan',
                actors: 'Leonardo DiCaprio, Marion Cotillard, Tom Hardy',
                imdb_rating: '8.8',
                imdb_votes: '2,200,000',
                type: 'movie',
                user_id: 'user-1',
                created_at: new Date('2024-01-20').toISOString()
            },
            {
                id: 3,
                title: 'Breaking Bad',
                year: '2008-2013',
                plot: 'A high school chemistry teacher turned methamphetamine manufacturer.',
                imdb_id: 'tt0903747',
                poster_url: 'https://m.media-amazon.com/images/M/MV5BMTJiMzgwZTktYzZhZC00YzhkLWIyMzEtMGM2M2M2N2QxMWI5XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_SX300.jpg',
                genre: 'Crime, Drama, Thriller',
                director: 'Vince Gilligan',
                actors: 'Bryan Cranston, Aaron Paul, Anna Gunn',
                imdb_rating: '9.5',
                imdb_votes: '1,700,000',
                type: 'series',
                user_id: 'user-2',
                created_at: new Date('2024-01-25').toISOString()
            },
            {
                id: 4,
                title: 'The Dark Knight',
                year: '2008',
                plot: 'When the menace known as the Joker wreaks havoc on Gotham.',
                imdb_id: 'tt0468569',
                poster_url: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg',
                genre: 'Action, Crime, Drama',
                director: 'Christopher Nolan',
                actors: 'Christian Bale, Heath Ledger, Aaron Eckhart',
                imdb_rating: '9.0',
                imdb_votes: '2,500,000',
                type: 'movie',
                user_id: 'user-2',
                created_at: new Date('2024-02-01').toISOString()
            },
            {
                id: 5,
                title: 'Stranger Things',
                year: '2016-2022',
                plot: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments.',
                imdb_id: 'tt4574334',
                poster_url: 'https://m.media-amazon.com/images/M/MV5BMjEzMDAxOTUyMV5BMl5BanBnXkFtZTgwNzU1MzE2MjE@._V1_SX300.jpg',
                genre: 'Drama, Fantasy, Horror',
                director: 'Matt Duffer, Ross Duffer',
                actors: 'Millie Bobby Brown, Finn Wolfhard, Winona Ryder',
                imdb_rating: '8.7',
                imdb_votes: '800,000',
                type: 'series',
                user_id: 'user-3',
                created_at: new Date('2024-02-05').toISOString()
            }
        ];

        // Add mock ratings
        this.ratings = [
            { id: 1, movie_id: 1, source: 'Internet Movie Database', value: '8.7/10' },
            { id: 2, movie_id: 1, source: 'Rotten Tomatoes', value: '88%' },
            { id: 3, movie_id: 2, source: 'Internet Movie Database', value: '8.8/10' },
            { id: 4, movie_id: 2, source: 'Rotten Tomatoes', value: '87%' },
            { id: 5, movie_id: 3, source: 'Internet Movie Database', value: '9.5/10' },
            { id: 6, movie_id: 3, source: 'Rotten Tomatoes', value: '97%' },
            { id: 7, movie_id: 4, source: 'Internet Movie Database', value: '9.0/10' },
            { id: 8, movie_id: 4, source: 'Rotten Tomatoes', value: '94%' },
            { id: 9, movie_id: 5, source: 'Internet Movie Database', value: '8.7/10' },
            { id: 10, movie_id: 5, source: 'Rotten Tomatoes', value: '91%' }
        ];
    }

    async ensureUserProfile(userId, userData = {}) {
        const existingProfile = this.userProfiles.find(p => p.user_id === userId);
        if (!existingProfile) {
            const newProfile = {
                id: this.userProfiles.length + 1,
                user_id: userId,
                display_name: userData.displayName || userData.name || 'User',
                email: userData.email || '',
                photo_url: userData.photoURL || userData.photoUrl || ''
            };
            this.userProfiles.push(newProfile);
            return newProfile;
        }
        return existingProfile;
    }

    async saveMovie(movieData, userId, userData = {}) {
        await this.ensureUserProfile(userId, userData);
        
        const existingMovie = this.movies.find(m => m.user_id === userId && m.imdb_id === movieData.imdbID);
        if (existingMovie) {
            throw new Error('Movie already exists in your list');
        }

        const movieRecord = {
            id: this.movies.length + 1,
            title: movieData.Title || movieData.title,
            year: movieData.Year || movieData.year,
            plot: movieData.Plot || movieData.plot,
            imdb_id: movieData.imdbID || movieData.imdbId,
            poster_url: movieData.Poster || movieData.poster,
            genre: movieData.Genre || movieData.genre,
            director: movieData.Director || movieData.director,
            actors: movieData.Actors || movieData.actors,
            imdb_rating: movieData.imdbRating || movieData.ImdbRating,
            imdb_votes: movieData.imdbVotes || movieData.ImdbVotes,
            type: movieData.Type || movieData.type,
            user_id: userId,
            created_at: new Date().toISOString()
        };

        this.movies.push(movieRecord);

        // Save ratings if they exist
        const ratings = movieData.Ratings || movieData.ratings;
        if (ratings && ratings.length > 0) {
            const ratingRecords = ratings.map(rating => ({
                id: this.ratings.length + 1,
                movie_id: movieRecord.id,
                source: rating.Source,
                value: rating.Value
            }));
            this.ratings.push(...ratingRecords);
        }

        return movieRecord;
    }

    async getSavedMovies(userId) {
        const userMovies = this.movies.filter(m => m.user_id === userId);
        return userMovies.map(movie => ({
            ...movie,
            ratings: this.ratings.filter(r => r.movie_id === movie.id)
        }));
    }

    async deleteMovie(movieId, userId) {
        const movieIndex = this.movies.findIndex(m => m.id === parseInt(movieId) && m.user_id === userId);
        if (movieIndex === -1) {
            throw new Error('Movie not found');
        }
        
        this.movies.splice(movieIndex, 1);
        this.ratings = this.ratings.filter(r => r.movie_id !== parseInt(movieId));
        
        return { success: true };
    }

    async checkMovieExists(imdbId, userId) {
        const movie = this.movies.find(m => m.user_id === userId && m.imdb_id === imdbId);
        return { exists: !!movie };
    }

    async getOtherUsersMovies(currentUserId) {
        const otherUsersMovies = this.movies.filter(m => m.user_id !== currentUserId);
        
        // Group movies by user
        const groupedMovies = {};
        otherUsersMovies.forEach(movie => {
            const userId = movie.user_id;
            const userProfile = this.userProfiles.find(p => p.user_id === userId);
            
            if (!groupedMovies[userId]) {
                groupedMovies[userId] = {
                    user: {
                        id: userId,
                        displayName: userProfile?.display_name || 'Unknown User',
                        photoUrl: userProfile?.photo_url || ''
                    },
                    movies: []
                };
            }
            
            const movieWithRatings = {
                ...movie,
                ratings: this.ratings.filter(r => r.movie_id === movie.id)
            };
            groupedMovies[userId].movies.push(movieWithRatings);
        });

        return Object.values(groupedMovies);
    }

    async saveSearchHistory(query, userId) {
        this.searchHistory.push({
            id: this.searchHistory.length + 1,
            query,
            user_id: userId,
            searched_at: new Date().toISOString()
        });
    }
}

module.exports = {
    database: new MockDatabaseService()
};
