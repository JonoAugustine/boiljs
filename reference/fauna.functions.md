# Functions used in Fauna DB

## Register

### Without Time Limit

```FQL
Query(
  Lambda(
    ["input"],
    Create(
      Collection("User"), 
      {
        credentials: { password: Select("password", Var("input")) },
        data: { 
          email: Select("email", Var("input")),
          username: Select("username", Var("input"), null),
          role: "GENERIC"
        }
      }
    )
  )
)
```

### With Time Limit

```FQL
Query(
  Lambda(
    ["input"],
    Let(
      {
        response: Create(
          Collection("User"), 
          {
            credentials: { password: Select("password", Var("input")) },
            data: { 
              email: Select("email", Var("input")),
              username: Select("username", Var("input"), null),
              role: "GENERIC"
            }
          }
        )
      },
      {
        data: {
          token: Create(Tokens(),
            {
              instance: Select("ref", Var("response")),
              ttl: TimeAdd(Now(), 3, 'hour')
            }
          )
        }
      }
    )
  )
)
```

## Login

```FQL
Query(
  Lambda(
    ["input"],
    Let(
      {
        response: Login(
          Match(
            Index("usersByEmail"),
            Select("email", Var("input"))
          ),
          { password: Select("password", Var("input")) }
        )
      },
      {
        data: {
          token: Select("secret", Var("response")),
          user: Select("instance", Var("response"))
        }
      }
    )
  )
)
```
