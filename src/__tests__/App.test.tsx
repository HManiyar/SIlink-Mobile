import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../../App';

describe('App navigation', () => {
  it('shows the five bottom tabs and lands on Home', async () => {
    await render(<App />);

    for (const tab of ['Home', 'Directory', 'Post', 'Connections', 'Profile']) {
      expect(screen.getAllByText(tab).length).toBeGreaterThan(0);
    }
    expect(await screen.findByText('• CCTV and video surveillance')).toBeTruthy();
  });

  it('switches to the Directory tab', async () => {
    await render(<App />);

    await fireEvent.press(screen.getByRole('button', { name: /Directory/ }));

    expect(
      await screen.findByText('Search verified SIs by location, system type and OEM brand.'),
    ).toBeTruthy();
  });
});
