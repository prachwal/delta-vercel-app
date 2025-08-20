import { createMachine, assign } from "xstate";

export interface CounterContext {
  count: number;
}

export type CounterEvent =
  | { type: "INCREMENT" }
  | { type: "DECREMENT" }
  | { type: "RESET" };

export const counterMachine = createMachine({
  id: "counter",
  initial: "active",
  context: {
    count: 0,
  },
  states: {
    active: {
      on: {
        INCREMENT: {
          actions: assign({
            count: ({ context }) => context.count + 1,
          }),
        },
        DECREMENT: {
          actions: assign({
            count: ({ context }) => context.count - 1,
          }),
        },
        RESET: {
          actions: assign({
            count: () => 0,
          }),
        },
      },
    },
  },
});
