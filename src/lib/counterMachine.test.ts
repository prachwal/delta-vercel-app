import { describe, it, expect } from "vitest";
import { createActor } from "xstate";
import { counterMachine } from "./counterMachine";

describe("counterMachine", () => {
  it("should start with count 0", () => {
    const actor = createActor(counterMachine);
    actor.start();
    expect(actor.getSnapshot().context.count).toBe(0);
    actor.stop();
  });

  it("should increment count", () => {
    const actor = createActor(counterMachine);
    actor.start();
    actor.send({ type: "INCREMENT" });
    expect(actor.getSnapshot().context.count).toBe(1);
    actor.stop();
  });

  it("should decrement count", () => {
    const actor = createActor(counterMachine);
    actor.start();
    actor.send({ type: "INCREMENT" });
    actor.send({ type: "INCREMENT" });
    actor.send({ type: "DECREMENT" });
    expect(actor.getSnapshot().context.count).toBe(1);
    actor.stop();
  });

  it("should allow negative values", () => {
    const actor = createActor(counterMachine);
    actor.start();
    actor.send({ type: "DECREMENT" });
    expect(actor.getSnapshot().context.count).toBe(-1);
    actor.stop();
  });

  it("should reset count to 0", () => {
    const actor = createActor(counterMachine);
    actor.start();
    actor.send({ type: "INCREMENT" });
    actor.send({ type: "INCREMENT" });
    actor.send({ type: "RESET" });
    expect(actor.getSnapshot().context.count).toBe(0);
    actor.stop();
  });

  it("should handle multiple increments", () => {
    const actor = createActor(counterMachine);
    actor.start();
    for (let i = 0; i < 5; i++) {
      actor.send({ type: "INCREMENT" });
    }
    expect(actor.getSnapshot().context.count).toBe(5);
    actor.stop();
  });

  it("should handle increment and decrement sequence", () => {
    const actor = createActor(counterMachine);
    actor.start();
    actor.send({ type: "INCREMENT" });
    actor.send({ type: "INCREMENT" });
    actor.send({ type: "DECREMENT" });
    actor.send({ type: "INCREMENT" });
    expect(actor.getSnapshot().context.count).toBe(2);
    actor.stop();
  });
});
