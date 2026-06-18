abstract class BankAccount{

int accountNumber;
String accountHolderName;
double balance;

BankAccount(int accountNumber,String accountHolderName,double balance){
this.accountNumber=accountNumber;
this.accountHolderName=accountHolderName;
this.balance=balance;
}

void deposit(double amount){
balance=balance+amount;
System.out.println("Amount Deposited: "+amount);
}

void displayDetails(){
System.out.println("Account Number: "+accountNumber);
System.out.println("Account Holder Name: "+accountHolderName);
System.out.println("Balance: "+balance);
}

abstract void calculateInterest();

}

class SavingsAccount extends BankAccount{

SavingsAccount(int accountNumber,String accountHolderName,double balance){
super(accountNumber,accountHolderName,balance);
}

void calculateInterest(){
double interest=balance*0.05;
System.out.println("Savings Account Interest: "+interest);
}

}

class CurrentAccount extends BankAccount{

CurrentAccount(int accountNumber,String accountHolderName,double balance){
super(accountNumber,accountHolderName,balance);
}

void calculateInterest(){
double interest=balance*0.03;
System.out.println("Current Account Interest: "+interest);
}

}

public class Exp10{

public static void main(String[] args){

SavingsAccount s1=new SavingsAccount(101,"Anant garg",50000);

s1.deposit(10000);
s1.displayDetails();
s1.calculateInterest();

System.out.println();

CurrentAccount c1=new CurrentAccount(201,"Rohit sharma",40000);

c1.deposit(5000);
c1.displayDetails();
c1.calculateInterest();

}

}