#include <stdio.h>
int add(int a, int b){
    return a+b;
}

int main(){
    int a,b,result;
    printf("Enter your numbers\n");
    scanf("%d %d",&a, &b);
    result = add(a,b);
    printf("%d",result);
    return 0;

}