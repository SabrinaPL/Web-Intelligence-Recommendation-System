import csv

def read_csv(users_file, movies_file, ratings_file):
    files = [users_file, movies_file, ratings_file]
    
    if not all(isinstance(f, str) for f in files):
        raise TypeError("All file paths must be strings")
    
    if not all(f.strip() for f in files):
        raise ValueError("File paths cannot be empty")
   
    try: 
        # Load movies
        movies = {}
    
        with open(movies_file, newline="", encoding="utf-8") as f:
            reader = csv.reader(f, delimiter=";")
            next(reader) # I use this to skip the headers
        
            for row in reader:
                movie_id = int(row[0])
                title = row[1].strip('"')
                movies[movie_id] = title
            
        # Load users
        users = {}
    
        with open(users_file, newline="", encoding="utf-8") as f:
            reader = csv.reader(f, delimiter=";")
            next(reader)
        
            for row in reader:
                user_id = int(row[0])
                username = row[1]
                users[user_id] = username
            
        # Load ratings
        data = {username: {} for username in users.values()}
    
        with open(ratings_file, newline="", encoding="utf-8") as f:
            reader = csv.reader(f, delimiter=";")
            next(reader)
        
            for row in reader:
                user_id = int(row[0])
                movie_id = int(row[1])
                rating = float(row[2])
                username = users[user_id]
                movie_title = movies[movie_id]
                data[username][movie_title] = rating
            
        return data
    
    except Exception as e:
        raise RuntimeError(f"Failed to read CSV files: {e}")