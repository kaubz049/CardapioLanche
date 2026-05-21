import { Injectable } from '@angular/core';
import { Lanche } from '../models/lanche.model';

@Injectable({
  providedIn: 'root',
})
export class LancheLocal {
  private storageKey = 'lanches';

  getAll(): Lanche[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  saveAll(lanches: Lanche[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(lanches));
  }

  add(lanche: Lanche): void {
    const lanches = this.getAll();
    lanches.push(lanche);
    this.saveAll(lanches);
  }

  getById(id: number): Lanche | undefined {
    return this.getAll().find((lanche) => lanche.id === id);
  }

  update(updatedLanche: Lanche): void {
    const lanches = this.getAll().map((lanche) =>
      lanche.id === updatedLanche.id ? updatedLanche : lanche,
    );
    this.saveAll(lanches);
  }

  delete(id: number): void {
    const lanches = this.getAll().filter((lanche) => lanche.id !== id);
    this.saveAll(lanches);
  }
}
