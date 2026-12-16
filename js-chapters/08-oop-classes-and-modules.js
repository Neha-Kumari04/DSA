// OOP, Classes & Private Fields

class BankAccount {
  #balance = 0;
  static bankName = 'JS National Bank';

  static {
    this.bankName = this.bankName.toUpperCase();
  }

  constructor(owner, initialDeposit = 0) {
    this.owner = owner;
    this.#balance = initialDeposit;
  }

  deposit(amount) {
    if (amount <= 0) throw new RangeError('Amount must be positive');
    this.#balance += amount;
    return this;
  }

  #log(type, amount) {
    console.log(`[${BankAccount.bankName}] ${this.owner} ${type}: ${amount}`);
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error('Insufficient funds');
    this.#balance -= amount;
    this.#log('WITHDRAW', amount);
    return this;
  }

  get balance() {
    return this.#balance;
  }
}

class SavingsAccount extends BankAccount {
  constructor(owner, initialDeposit, interestRate = 0.05) {
    super(owner, initialDeposit);
    this.interestRate = interestRate;
  }

  addInterest() {
    return this.deposit(this.balance * this.interestRate);
  }
}

const acc = new SavingsAccount('Neha', 1000, 0.1);
acc.deposit(500).addInterest().withdraw(150);
console.log(acc.balance, acc instanceof BankAccount);

// practice below
