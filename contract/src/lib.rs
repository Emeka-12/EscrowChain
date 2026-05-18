#![no_std]

use soroban_sdk::{contract, contractimpl, symbol_short, Env, Symbol};

const INIT_KEY: Symbol = symbol_short!("INIT");

#[contract]
pub struct EscrowContract;

#[contractimpl]
impl EscrowContract {
    pub fn initialize(env: Env) {
        if env.storage().instance().has(&INIT_KEY) {
            panic!("already initialized");
        }
        env.storage().instance().set(&INIT_KEY, &true);
    }

    pub fn is_initialized(env: Env) -> bool {
        env.storage().instance().get(&INIT_KEY).unwrap_or(false)
    }
}
