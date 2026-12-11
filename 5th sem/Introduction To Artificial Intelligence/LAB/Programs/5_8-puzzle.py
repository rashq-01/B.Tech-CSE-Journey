import heapq

def manhattan_distance(state , goal):
    distance = 0
    for i in range(1,9):
        x1 , y1 = divmod(state.index(i) , 3)
        x2 , y2 = divmod(goal.index(i) , 3)

        distance += (abs(x1 - x2) + abs(y1-y2))

    return distance



# def get_n(state):
#     neighbors = []

#     idx = state.index(0)
#     x,y = divmod(idx,3)

#     for dx,dy in [(1,0),(0,1),(-1,0),(0,-1)]:
#         nx , ny = x+dx , y+dy

#         if 0<=nx<3 and 0<=ny<3:
#             new_idx = nx*3 + ny
#             new_state = list(state)

#             new_state[idx] , new_state[new_idx] = (new_state[new_idx],new_state[idx])

#             neighbors.append(tuple(new_state))
#     return neighbors


# def a_star(start , goal):
#     open_list = []

#     heapq.heappush(
#         open_list,
#         (manhattan_distance(start,goal),0 , start , [start])
#     )

#     visited = set()

#     while visited:
#         f , cost , current , path = heapq.heappop(open_list)

#         if current in visited:
#             continue

#         visited.add(current)

#         if current == goal:
#             return path

#         for nbr in get_n(current):
#             if nbr not in visited:
#                 new_cost = cost + 1
#                 new_f = new_cost + manhattan_distance(nbr , goal)

#                 heapq.heappush(
#                     open_list,
#                     (new_f , new_cost , nbr , path + [nbr])
#                 )
#     return None



def getN(state):
    neighbors = []

    idx = state.index(0)
    x,y = divmod(idx,3)

    for dx,dy in [(1,0),(0,1),(-1,0),(0,-1)]:
        nx,ny = x+dx,y+dy
        if 0<=nx<3 and 0<=ny<3:
            new_idx = nx * 3 + ny
            new_state = list(state)

            new_state[idx],new_state[new_idx] = (new_state[new_idx],new_state[idx])

            neighbors.append(tuple(new_state))
    return neighbors


def a_star(start , goal):
    open_list = []

    heapq.heappush(
        open_list,
        (manhattan_distance(start , goal) , 0 , start , [start])
    )

    visited = set()

    while open_list:
        f , cost , current , path = heapq.heappop(open_list)

        if current in visited:
            continue

        visited.add(current)

        if current == goal:
            return path

        for nbr in getN(current):
            if nbr not in visited:
                new_cost = cost + 1
                new_f = new_cost + manhattan_distance(nbr , goal)

                heapq.heappush(open_list ,(new_f , new_cost , nbr, path + [nbr]))
    return None


start = (1,2,3,
         4,0,6,
         7,5,8)

goal = (1,2,3,
        4,5,6,
        7,8,0)

solution = a_star(start,goal)

if solution:
    print("Solution steps : ")
    for step in solution:
        print(step[:3])
        print(step[3:6])
        print(step[6:9])
        print()
else:
    print("No solution found")

