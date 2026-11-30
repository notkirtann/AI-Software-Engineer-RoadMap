# Redis Command
- set -> stores single key-value pair in Redis (updates the entire value of the key)
- get -> retrieves the value of a key from Redis
- del -> deletes a key-value pair from Redis
- hset -> stores a field-value pair in a Redis hash
- hget -> retrieves the value of a field from a Redis hash 
- hgetall -> retrieves all field-value pairs from a Redis hash (give getting entire object)
- hdel -> deletes a field-value pair from a Redis hash
- hkeys -> retrieves all field names from a Redis hash
- hvals -> retrieves all field values from a Redis hash
- hlen -> retrieves the number of fields in a Redis hash
- hexists -> checks if a field exists in a Redis hash

## Behind the scene architecture of Redis json vs hash:
- Redis JSON: When you use Redis JSON, the entire object is stored as a single key-value pair in Redis. This means that when you retrieve the object, you get the entire object back. However, if you want to update a specific field in the object, you need to retrieve the entire object, modify it, and then store it back in Redis. This can be inefficient if the object is large and you only need to update a small part of it.

- Redis Hash: When you use Redis Hash, each field in the object is stored as a separate field-value pair in a Redis hash. This means that you can retrieve and update individual fields without having to retrieve the entire object. This can be more efficient if you only need to update a small part of the object.
