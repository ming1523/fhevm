import { describe, expect, test } from "bun:test";

import { resumeRepairStep } from "./flow/up-flow";
import type { State } from "./types";

const completeState = (): State => ({
  target: "latest-main",
  lockPath: "/tmp/latest-main.json",
  versions: {
    target: "latest-main",
    lockName: "latest-main.json",
    sources: ["test"],
    env: {
      GATEWAY_VERSION: "02f6cc0",
      HOST_VERSION: "02f6cc0",
      COPROCESSOR_DB_MIGRATION_VERSION: "02f6cc0",
      COPROCESSOR_HOST_LISTENER_VERSION: "02f6cc0",
      COPROCESSOR_GW_LISTENER_VERSION: "02f6cc0",
      COPROCESSOR_TX_SENDER_VERSION: "02f6cc0",
      COPROCESSOR_TFHE_WORKER_VERSION: "02f6cc0",
      COPROCESSOR_ZKPROOF_WORKER_VERSION: "02f6cc0",
      COPROCESSOR_SNS_WORKER_VERSION: "02f6cc0",
      CONNECTOR_DB_MIGRATION_VERSION: "02f6cc0",
      CONNECTOR_GW_LISTENER_VERSION: "02f6cc0",
      CONNECTOR_KMS_WORKER_VERSION: "02f6cc0",
      CONNECTOR_TX_SENDER_VERSION: "02f6cc0",
      CORE_VERSION: "v0.13.10-rc.3",
      RELAYER_VERSION: "v0.11.0-rc.2",
      RELAYER_MIGRATE_VERSION: "v0.11.0-rc.1",
      TEST_SUITE_VERSION: "02f6cc0",
    },
  },
  overrides: [],
  scenario: {
    version: 1,
    kind: "coprocessor-consensus",
    origin: "default",
    hostChains: [{ key: "host", chainId: "12345", rpcPort: 8545 }],
    topology: { count: 1, threshold: 1 },
    instances: [{ index: 0, source: { mode: "inherit" }, env: {}, args: {} }],
  },
  completedSteps: [
    "preflight",
    "resolve",
    "generate",
    "base",
    "kms-signer",
    "gateway-deploy",
    "host-deploy",
    "discover",
    "regenerate",
    "validate",
    "coprocessor",
    "kms-connector",
    "bootstrap",
    "relayer",
    "test-suite",
  ],
  updatedAt: "2026-03-31T00:00:00.000Z",
});

describe("resumeRepairStep", () => {
  test("repairs from relayer when a partially running stack is missing fhevm-relayer", () => {
    const running = [
      "fhevm-minio",
      "coprocessor-and-kms-db",
      "kms-core",
      "host-node",
      "gateway-node",
      "coprocessor-host-listener",
      "coprocessor-host-listener-poller",
      "coprocessor-gw-listener",
      "coprocessor-tfhe-worker",
      "coprocessor-zkproof-worker",
      "coprocessor-sns-worker",
      "coprocessor-transaction-sender",
      "kms-connector-gw-listener",
      "kms-connector-kms-worker",
      "kms-connector-tx-sender",
      "fhevm-relayer-db",
      "fhevm-test-suite-e2e-debug",
    ];
    expect(resumeRepairStep(completeState(), running)).toBe("relayer");
  });

  test("returns nothing when every steady-state service is present", () => {
    const running = [
      "fhevm-minio",
      "coprocessor-and-kms-db",
      "kms-core",
      "host-node",
      "gateway-node",
      "coprocessor-host-listener",
      "coprocessor-host-listener-poller",
      "coprocessor-gw-listener",
      "coprocessor-tfhe-worker",
      "coprocessor-zkproof-worker",
      "coprocessor-sns-worker",
      "coprocessor-transaction-sender",
      "kms-connector-gw-listener",
      "kms-connector-kms-worker",
      "kms-connector-tx-sender",
      "fhevm-relayer-db",
      "fhevm-relayer",
      "fhevm-test-suite-e2e-debug",
    ];
    expect(resumeRepairStep(completeState(), running)).toBeUndefined();
  });
});
