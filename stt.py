n = int(input("Enter disks: "))
def tower_of_hanoi(n, Ox, Au, Dn):
    if n == 1:
        print('Move the disk one from {Ox}} to {Dn}')
    return (n-1, Ox, Dn, Au)

print("Move disk {n} from {Ox} to {Dn}")
tower_of_hanoi(n-1,Au,Ox,Dn)

n = int(input("Enter no of disks: "))
tower_of_hanoi(n,'A','B','C')
