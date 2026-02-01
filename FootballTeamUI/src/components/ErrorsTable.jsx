export default function ErrorsTable({ errors }) {
    if (!errors?.length) return null;
  
    return (
      <>
        <h3>Errors</h3>
        <table border="1">
          <thead>
            <tr>
              <th>Row Number</th>
              <th>Row</th>
              <th>Error</th>
            </tr>
          </thead>
          <tbody>
            {errors.map((e, i) => (
              <tr key={i}>
                <td>{e.rowNumber}</td>
                <td>{JSON.stringify(e.row)}</td>
                <td>{e.error}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );
  }
  