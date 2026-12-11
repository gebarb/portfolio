declare global {
    interface Window {
        bootstrap?: {
            ScrollSpy: new (
                element: Element | string,
                config?: {
                    target?: string | Element | null;
                    offset?: number;
                    [key: string]: unknown;
                },
            ) => { dispose(): void };
        };
    }
}

export {};
