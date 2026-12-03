# Live Leaderboard
It requires mainly four new things to be implemented:
1. incr
2. zincrby
3. zrevrange
4. zrevrank

Explanation of each command:
1. **incr**: This command is used to increment the value of a key by 1. If the key does not exist, it is set to 0 before performing the operation. This is useful for keeping track of scores or counts in a leaderboard.
2. **zincrby**: This command is used to increment the score of a member in a sorted set by a specified amount. If the member does not exist, it is added to the sorted set with the specified score. This is useful for updating scores in a leaderboard.
3. **zrevrange**: This command is used to retrieve a range of members from a sorted set, ordered from highest to lowest score. It takes two arguments: the start and stop indices of the range. This is useful for displaying the top players in a leaderboard.
4. **zrevrank**: This command is used to retrieve the rank of a member in a sorted set, ordered from highest to lowest score. It returns the rank of the member, with 0 being the highest rank. This is useful for determining a player's position in a leaderboard.

## Things to be implemented in the code:
1. **POST /post/:id/view**: 
  - increment view count of a post by 1 using **incr** command.
2. **POST /leaderboard/score**: 
  - increment score of a player by a specified amount using **zincrby** command.
3. **GET /leaderboard**: 
  - retrieve the top players in the leaderboard using **zrevrange** command.
4. **GET /leaderboard/:id/rank**: 
  - retrieve the rank of a player in the leaderboard using **zrevrank** command.